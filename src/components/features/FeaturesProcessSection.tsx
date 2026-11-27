const steps = [
  {
    title: "Analyze Sentiment",
    description:
      "Every comment is classified with a transparent confidence score.",
    icon: "fa-face-smile",
    iconSize: "text-[27px]",
    descriptionWidth: "max-w-[260px]",
  },
  {
    title: "Extract Keywords",
    description:
      "Surface the words and phrases customers repeat most.",
    icon: "fa-hashtag",
    iconSize: "text-[31px]",
    descriptionWidth: "max-w-[260px]",
  },
  {
    title: "Understand Trends",
    description:
      "Track sentiment and categories over time to spot shifts early.",
    icon: "fa-chart-line",
    iconSize: "text-[29px]",
    descriptionWidth: "max-w-[270px]",
  },
  {
    title: "Generate AI Insights",
    description:
      "Receive clear summaries and suggested next actions.",
    icon: "fa-wand-magic-sparkles",
    iconSize: "text-[29px]",
    descriptionWidth: "max-w-[260px]",
  },
];

const FeaturesProcessSection = () => {
  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-[110px]">
      <div className="custom-container">
        <div className="mx-auto mb-16 max-w-[750px] text-center sm:mb-20">
          <p className="mb-4 text-xs font-bold tracking-[2px] text-[#4338CA] sm:text-sm">
            HOW FEATURES WORK TOGETHER
          </p>

          <h2 className="text-[30px] leading-[1.2] font-bold tracking-normal text-[#151A35] sm:text-4xl lg:text-[40px]">
            Four Powerful Capabilities. One Clear
            <br className="hidden sm:block" />
            Customer Picture.
          </h2>
        </div>

        <div className="relative">
          <div className="absolute top-[46px] left-[12.5%] hidden h-[2px] w-[75%] bg-[#C7D2FE] lg:block"></div>

          <div className="relative flex flex-col lg:flex-row">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className={`w-full text-center lg:w-1/4 ${
                  index < steps.length - 1 ? "mb-12 lg:mb-0" : ""
                }`}
              >
                <div className="relative mx-auto mb-7 flex h-[92px] w-[92px] items-center justify-center rounded-[27px] bg-gradient-to-br from-[#4338CA] to-[#2563EB] text-white shadow-[0_12px_20px_rgba(67,56,202,0.25)]">
                  <i
                    className={`fa-solid ${step.icon} ${step.iconSize}`}
                    aria-hidden="true"
                  ></i>

                  <span className="absolute -top-[10px] -right-[10px] flex h-8 w-8 items-center justify-center rounded-full bg-[#151A35] text-sm font-bold text-white">
                    {index + 1}
                  </span>
                </div>

                <h3 className="mb-3 text-lg font-bold text-[#151A35] sm:text-xl">
                  {step.title}
                </h3>

                <p
                  className={`mx-auto ${step.descriptionWidth} text-sm leading-6 text-[#52627C] sm:text-base`}
                >
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesProcessSection;
