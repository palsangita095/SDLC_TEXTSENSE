const FullStorySection = () => {
  return (
    <section className="relative min-h-[600px] overflow-hidden bg-[#F8FAFC] py-10 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-12 lg:mb-0">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-inter font-extrabold tracking-tight text-gray-900 leading-tight">
            Your Customers Are Talking. Are You
            <br className="hidden sm:block" />
            Hearing the Full Story?
          </h2>
        </div>

        <div className="relative mx-auto max-w-[1320px] lg:h-[390px]">
          <div className="relative lg:absolute lg:left-0 lg:top-[85px] w-full sm:max-w-[280px] bg-white/80 border border-gray-200 rounded-xl p-4 shadow-sm mb-5 lg:mb-0">
            <div className="flex items-center mb-3">
              <i className="fa-solid fa-quote-left text-gray-300 text-xs mr-2"></i>
              <h3 className="text-sm font-bold text-gray-800">Review</h3>
            </div>

            <p className="text-sm text-gray-500 leading-relaxed">
              &ldquo;Delivery was late again, third time this month.&rdquo;
            </p>
          </div>

          <div className="relative lg:absolute lg:left-[27%] lg:top-[170px] w-full sm:max-w-[280px] bg-white/80 border border-gray-200 rounded-xl p-4 shadow-sm mb-5 lg:mb-0">
            <div className="flex items-center mb-3">
              <i className="fa-solid fa-quote-left text-gray-300 text-xs mr-2"></i>
              <h3 className="text-sm font-bold text-gray-800">Survey</h3>
            </div>

            <p className="text-sm text-gray-500 leading-relaxed">
              &ldquo;Support team was amazing, quick fix!&rdquo;
            </p>
          </div>

          <div className="relative lg:absolute lg:left-[52%] lg:top-[75px] w-full sm:max-w-[280px] bg-white/80 border border-gray-200 rounded-xl p-4 shadow-sm mb-5 lg:mb-0">
            <div className="flex items-center mb-3">
              <i className="fa-solid fa-quote-left text-gray-300 text-xs mr-2"></i>
              <h3 className="text-sm font-bold text-gray-800">Complaint</h3>
            </div>

            <p className="text-sm text-gray-500 leading-relaxed">
              &ldquo;App keeps crashing on checkout.&rdquo;
            </p>
          </div>

          <div className="relative lg:absolute lg:right-0 lg:top-[155px] w-full sm:max-w-[280px] bg-white/80 border border-gray-200 rounded-xl p-4 shadow-sm mb-5 lg:mb-0">
            <div className="flex items-center mb-3">
              <i className="fa-solid fa-quote-left text-gray-300 text-xs mr-2"></i>
              <h3 className="text-sm font-bold text-gray-800">Comment</h3>
            </div>

            <p className="text-sm text-gray-500 leading-relaxed">
              &ldquo;Pricing feels fair for the value.&rdquo;
            </p>
          </div>

          <div className="relative lg:absolute lg:left-[53%] lg:top-[190px] lg:-translate-x-1/2 lg:-translate-y-1/2 flex items-center justify-center mx-auto mt-5 lg:mt-0 w-[76px] h-[76px] rounded-full bg-red-50 border border-red-100 shadow-sm z-10">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-100">
              <i className="fa-solid fa-triangle-exclamation text-red-600 text-xl"></i>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FullStorySection;
