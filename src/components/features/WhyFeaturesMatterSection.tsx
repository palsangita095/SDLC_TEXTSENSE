const benefitCards = [
  {
    icon: "fa-regular fa-clock",
    stat: "12 hrs",
    statClass: "text-[42px] sm:text-[52px]",
    title: "Save 12 hours per week",
    description: "Replace manual comment reading with instant analysis.",
  },
  {
    icon: "fa-solid fa-bolt",
    stat: "3x",
    statClass: "text-[42px] sm:text-[52px]",
    title: "Prioritize issues 3x faster",
    description: "Confidence scores and queues point to what matters.",
  },
  {
    icon: "fa-solid fa-arrow-trend-down",
    stat: "Earlier",
    statClass: "text-[42px] sm:text-[52px]",
    title: "Detect negative trends earlier",
    description: "Catch emerging themes before they become churn.",
  },
  {
    icon: "fa-solid fa-people-group",
    stat: "Every team",
    statClass:
      "whitespace-nowrap text-[34px] sm:text-[38px] lg:text-[36px] xl:text-[40px]",
    title: "Insights everyone understands",
    description: "Plain-language summaries for product, support and ops.",
  },
];

const WhyFeaturesMatterSection = () => {
  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-[110px]">
      <div className="custom-container">
        <div className="mb-12 text-center sm:mb-16">
          <p className="mb-4 text-xs font-bold tracking-[2px] text-[#4338CA] sm:text-sm">
            WHY IT MATTERS
          </p>

          <h2 className="text-[30px] leading-[1.2] font-bold tracking-[-1px] text-[#151A35] sm:text-4xl lg:text-[40px]">
            Why TEXTSENSE Features Matter
          </h2>
        </div>

        <div className="flex flex-wrap -mx-3">
          {benefitCards.map((card, index) => (
            <div
              key={card.title}
              className={`w-full px-3 sm:w-1/2 lg:w-1/4 ${
                index < benefitCards.length - 1 ? "mb-6 lg:mb-0" : "mb-0"
              }`}
            >
              <div className="group h-full min-h-[300px] rounded-[26px] border border-[#EEF0F7] bg-[#F6F7FC] p-6 transition-all duration-300 ease-in-out hover:-translate-y-2 hover:border-[#C7D2FE] hover:bg-white hover:shadow-[0_18px_40px_rgba(67,56,202,0.12)] sm:p-8 lg:min-h-[342px]">
                <div className="mb-7 flex h-[50px] w-[50px] items-center justify-center rounded-[15px] bg-[#EEF2FF] text-[#4338CA] transition-all duration-300 group-hover:bg-[#4338CA] group-hover:text-white">
                  <i className={`${card.icon} text-xl`}></i>
                </div>

                <h3
                  className={`mb-3 bg-gradient-to-r from-[#4338CA] to-[#2563EB] bg-clip-text leading-tight font-bold text-transparent ${card.statClass}`}
                >
                  {card.stat}
                </h3>

                <h4 className="mb-2 text-base leading-6 font-bold text-[#151A35] sm:text-lg">
                  {card.title}
                </h4>

                <p className="text-sm leading-[1.6] text-[#71819B] sm:text-base">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyFeaturesMatterSection;
